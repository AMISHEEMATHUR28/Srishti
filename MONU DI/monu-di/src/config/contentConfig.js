import defaultContent from "../data/content.json";
import { readStoredConfig } from "./configUtils";

const getContentConfig = () => readStoredConfig("contentConfig", defaultContent);

export const contentConfig = getContentConfig();

export const reloadContentConfig = () => getContentConfig();

export default contentConfig;
