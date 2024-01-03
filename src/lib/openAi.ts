import { Configuration, OpenAIApi } from "openai";

const configuration = new Configuration({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
});

const openai = new OpenAIApi(configuration);

const prompt = async (prompt: any, options: any) => {
    try {
        let current_response_index = 0
        
        await openai.createCompletion({
            model: "text-davinci-003",
            prompt: prompt,
            temperature: 0.5,
            max_tokens: 1709,
            stream: true,
        }, { ...options, responseType: 'stream', onDownloadProgress: (data) => {
            const responses = data.currentTarget.response.split('\n\n')
            responses.splice(responses.length - 1, 1)

            for(let i = current_response_index; i < responses.length; i++) {
                let response = responses[i]
                response = response.replace('data: ', '')
                try {
                    response = JSON.parse(response)

                    if(options.stream_event) {
                        options.stream_event(response)
                    }
                } catch(err) {
                    console.log(err)
                }
                
            }

            current_response_index = responses.length
        } });

        options.done()
    } catch (error: any) {
        if (error.response?.status) {
            console.error(error.response.status, error.message);
            error.response.data.on('data', (data: any) => {
                const message = data.toString();
                try {
                    const parsed = JSON.parse(message);
                    console.error('An error occurred during OpenAI request: ', parsed);
                } catch(error) {
                    console.error('An error occurred during OpenAI request: ', message);
                }
            });
        } else {
            console.error('An error occurred during OpenAI request', error);
        }

        if(options?.error && error?.message != 'canceled') {
            options.error(error)
        }
    }
}

export default prompt