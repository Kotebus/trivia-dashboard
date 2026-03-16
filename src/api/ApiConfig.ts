export interface ApiConfig {
    BASE_URL: string;
    API_ENDPOINT_URL: string;
    QUESTIONS_REQUEST_KEY: string;

    REFRESH_INTERVAL: number;
    ERROR_RETRY_INTERVAL: number;
    ERROR_RETRY_COUNT: number;
    SHOULD_RETRY_ON_ERROR: boolean;
}

export const API_CONFIG: ApiConfig = {
    BASE_URL: "https://opentdb.com/",
    API_ENDPOINT_URL: "api.php",
    QUESTIONS_REQUEST_KEY: "questions",

    REFRESH_INTERVAL: 0,
    ERROR_RETRY_INTERVAL: 1500,
    ERROR_RETRY_COUNT: 5,
    SHOULD_RETRY_ON_ERROR: true,
};