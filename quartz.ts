import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { Listen } from "./quartz/components/Listen"

const config = await loadQuartzConfig()
export default config
const { defaults } = await loadQuartzLayout()
export const layout = await loadQuartzLayout({
  defaults: { beforeBody: [...(defaults.beforeBody ?? []), Listen] },
})
