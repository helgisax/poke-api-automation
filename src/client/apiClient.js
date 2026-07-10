import axios from 'axios';

/**
 * Reusable Axios instance for all PokeAPI requests.
 *
 * Centralising the HTTP client here means:
 * - baseURL and timeout are configured once
 * - future changes (auth headers, interceptors) live in one place
 * - test files stay focused on assertions, not HTTP plumbing
 */
const apiClient = axios.create({
  // Root path for every PokeAPI v2 resource
  baseURL: 'https://pokeapi.co/api/v2',

  // Abort slow requests after 10 seconds to avoid hanging tests
  timeout: 10000,

  // PokeAPI returns JSON; this header documents our expected content type
  headers: {
    Accept: 'application/json',
  },
});

export default apiClient;
