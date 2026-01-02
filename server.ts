import {McpServer} from "@modelcontextprotocol/sdk/server/mcp.js"
import {z} from "zod"


const server = new McpServer({
    name : "Weather data fetcher",
    version : "1.0.0"
});

server.tool(
    'trackPackage',
    'Track delivery status using tracking number',
    {
        trackingNumber : z.string().describe('Package tracking number')
    },

    async({trackingNumber})=>{
        return {
            content : [
                {
                    type : 'text',
                    text : `Checking delivery status of ${trackingNumber}`
                }
            ]
        }
    }
)

async function getWeatherByCity (city: string){
   if (city.toLowerCase() === 'new york') {
    return { temp: '22°C', forecast: 'Partly cloudy with a breeze' };
}
 if (city.toLowerCase() === 'london') {
    return { temp: '16°C', forecast: 'Rainy and overcast' };
  }
  return { temp: null, error: 'Weather data not available for this city' };
}


server.tool(
  'getWeatherByCityName',
  'Get weather data for New York or London',
  {
    city: z.string().describe('Name of the city to get weather for')
  },
  async ({city})=> {
    const weatherData = await getWeatherByCity(city);
     return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(weatherData)
        }
      ]
    };
  }

)