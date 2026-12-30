const CONNECTION_ERROR =
  'Não foi possível conectar ao servidor. Tente novamente mais tarde.';

/** Error whose message can be shown to the user. */
export class ApiError extends Error {}

export function getErrorMessage(error: unknown): string {
  return error instanceof ApiError
    ? error.message
    : 'Ocorreu um erro inesperado. Tente novamente.';
}

export async function request<T>(
  path: string,
  options: { method?: 'GET' | 'POST' | 'PATCH'; body?: unknown } = {}
): Promise<T> {
  const { method = 'GET', body } = options;
  let response: Response;

  try {
    response = await fetch(`/api${path}`, {
      method,
      headers:
        body === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new ApiError(CONNECTION_ERROR);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const data = await response.json().catch(() => null);

  if (!response.ok || data === null) {
    throw new ApiError(data?.message ?? CONNECTION_ERROR);
  }

  return data;
}
