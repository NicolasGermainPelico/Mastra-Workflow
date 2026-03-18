import 'dotenv/config'
import { MastraClient } from '@mastra/client-js'

const stackPickerAgentName = 'stackpicker-agent'

export const mastraClient = new MastraClient({
  baseUrl: process.env.MASTRA_API_URL!,
})

const dostuff = async () => {
    const agents = await mastraClient.listAgents()
    if(agents[stackPickerAgentName]) {
        const stackPickerAgent = mastraClient.getAgent(stackPickerAgentName)
        const response = await stackPickerAgent.generate('Est ce que Mastra existe dans Wikipedia ?')
        console.log(response.text)
    } else {
        console.log(`Agent ${stackPickerAgentName} not found`)
    }
}

await dostuff()
