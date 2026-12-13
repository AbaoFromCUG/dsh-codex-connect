/** Node-free route constants shared by the Host and browser plugin halves. */

/** Detect bounded local/environment proxy candidates without changing settings. */
export const OPENAI_CODEX_PROXY_DETECT_PATH = '/plugins/dsh-openai-codex/proxy/detect'
/** Test one manually entered proxy origin without changing settings. */
export const OPENAI_CODEX_PROXY_TEST_PATH = '/plugins/dsh-openai-codex/proxy/test'
/** Browser references to the same routes, resolved against the served document. */
export const OPENAI_CODEX_PROXY_DETECT_ROUTE = OPENAI_CODEX_PROXY_DETECT_PATH.slice(1)
export const OPENAI_CODEX_PROXY_TEST_ROUTE = OPENAI_CODEX_PROXY_TEST_PATH.slice(1)
