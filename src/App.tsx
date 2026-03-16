import {SWRConfig, type SWRConfiguration} from "swr";
import {API_CONFIG} from "./api/ApiConfig.ts";
import {type AppConfig, defaultAppConfig} from "./AppConfig.ts";
import {Dashboard} from "./components/Dashboard/Dashboard.tsx";
import {Header} from "./components/Header/Header.tsx";
import type {DataItem} from "./types/DataItem.ts";
import type {FetchQuestions} from "./api/TriviaApi.ts";

/**
 * @property {AppConfig} [appConfig] - Application configuration settings. Defaults to defaultAppConfig if not provided.
 * @property {DataItem[]} [data] - Array of data to display. If provided, the app will use this data instead of fetching from API.
 * @property {FetchQuestions} [fetchQuestions] - Custom data fetcher. If provided, it will be used instead of the default API-based fetcher.
 * @property {SWRConfiguration} [swrConfigOverrides] - Optional SWR configuration overrides applied on top of defaults from API_CONFIG.
 */
export interface AppProps {
    appConfig?: AppConfig;
    data?: DataItem[];
    fetchQuestions?: FetchQuestions;
    swrConfigOverrides?: SWRConfiguration;
}

export const App = ({
        appConfig = defaultAppConfig,
        data,
        fetchQuestions,
        swrConfigOverrides,
    }: AppProps) => {
    const swrConfig: SWRConfiguration = {
        revalidateOnFocus: false,
        refreshInterval: API_CONFIG.REFRESH_INTERVAL,
        shouldRetryOnError: API_CONFIG.SHOULD_RETRY_ON_ERROR,
        errorRetryInterval: API_CONFIG.ERROR_RETRY_INTERVAL,
        errorRetryCount: API_CONFIG.ERROR_RETRY_COUNT,
        ...swrConfigOverrides,
    };

    return (
        <SWRConfig value={swrConfig}>
            {appConfig.header && (
                <Header
                    title={appConfig.header.title}
                    subtitle={appConfig?.header.subtitle}
                />)
            }

            <Dashboard
                sourceData={data}
                fetchDataAmount={appConfig.fetchDataAmount}
                allDataLabel={appConfig.allMainSlicesLabel}
                sortingType={appConfig.sorting}
                fetchQuestions={fetchQuestions}
            />
        </SWRConfig>
    );
}