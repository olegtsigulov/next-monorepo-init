import { type Level, type LoggerOptions, pino, stdTimeFunctions } from "pino";
import pretty from "pino-pretty";
import { getContext } from "./telemetry";

export type { Level };

type BaseErrorContext = {
  [key: string]: unknown;
  error?: unknown;
};

const stream = pretty({
  colorize: true,
  translateTime: "SYS:standard",
  ignore: "pid,hostname",
});

export const createLogger = <ErrorContext extends BaseErrorContext = BaseErrorContext>({
  level = "info",
  serviceName = "pal",
  env = "dev",
  onCaptureError = () => {},
}: {
  level: Level;
  serviceName?: string;
  env?: string;
  onCaptureError?: (error: unknown) => void;
}) => {
  const isDev = env === "dev";

  const serverOptions: LoggerOptions = {
    timestamp: stdTimeFunctions.isoTime,
    redact: {
      paths: ["password", "token", "authorization", "headers.authorization"],
      censor: "[hidden]",
    },
  };

  const baseLogger = pino(
    {
      name: serviceName,
      level,
      base: { env },
      mixin() {
        const { traceId } = getContext();
        return {
          ...(traceId ? { traceId } : {}),
        };
      },
      ...(isDev ? {} : serverOptions),
    },
    isDev ? stream : undefined
  );
  return {
    info: (msg: string, data?: Record<string, unknown>) => {
      baseLogger.info(data || {}, msg);
    },
    warn: (msg: string, data?: Record<string, unknown>) => {
      baseLogger.warn(data || {}, msg);
    },
    debug: (msg: string, data?: Record<string, unknown>) => {
      baseLogger.debug(data || {}, msg);
    },
    error: <T extends ErrorContext = ErrorContext>(
      msg: string,
      context?: unknown extends T ? never : T
    ) => {
      const { error, ...restContext } = context || {};

      const logContext: Record<string, unknown> = restContext;
      if (error) {
        // `err` naming is important for pino serialization
        logContext.err = error;
      }

      baseLogger.error(logContext, msg);

      if (error instanceof Error) {
        onCaptureError?.(error);
      }
    },
  };
};

export type Logger = ReturnType<typeof createLogger>;
