/**
 * TYPES
 * ----------------------
 **/

type ResponseModel<T> =
  | {
      ok: true;
      data: T | null;
    }
  | { ok: false; error: object };

type Validator<T> = (data: unknown) => data is T;

type FetchOptions<T> = {
  url: string;
  validator?: Validator<T>;
};

/**
 *  Service
 * ----------------------
 **/

const logError = (e: unknown) => {
  // Not necessary, but can add more logging options such as Sentry or other stuff.
  console.error("Failed fetch, see error", e);
};

const tryFetchData = async <T = unknown>({
  url,
  validator,
}: FetchOptions<T>): Promise<ResponseModel<T>> => {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    if (typeof validator === "function") {
      if (!validator(data)) {
        throw new Error("Data validation failed");
      }
    }
    return {
      ok: true as const,
      data: data as T,
    };
  } catch (e) {
    logError(e);
    return {
      ok: false as const,
      error: e instanceof Error ? e : { message: String(e) },
    };
  }
};

export { tryFetchData, type ResponseModel, type Validator };
