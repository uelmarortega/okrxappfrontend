// import OpenAI from 'openai'

// const openai = new OpenAI({
//   apiKey: import.meta.env.VITE_OPENAI_API_KEY, // This is the default and can be omitted
//   dangerouslyAllowBrowser: true
// })

// const prompt = async (prompt: any, options: any) => {
//   try {
//     const stream = await openai.chat.completions.create({
//       model: 'gpt-3.5-turbo-1106',
//       messages: [{ role: 'user', content: prompt }],
//       stream: true,
//     })
//     options.abort_controller(stream.controller)
//     for await (const chunk of stream) {
//       if (chunk.choices) {
//         options?.stream_event(chunk.choices[0]?.delta?.content || '')
//       }
//     }

//     options.done()
//   } catch (error: any) {
//     if (error.response?.status) {
//       console.error(error.response.status, error.message)
//       error.response.data.on('data', (data: any) => {
//         const message = data.toString()
//         try {
//           const parsed = JSON.parse(message)
//           console.error('An error occurred during OpenAI request: ', parsed)
//         } catch (error) {
//           console.error('An error occurred during OpenAI request: ', message)
//         }
//       })
//     } else {
//       console.error('An error occurred during OpenAI request', error)
//     }

//     if (options?.error && error?.message != 'canceled') {
//       options.error(error)
//     }
//   }
// }

// export default prompt
