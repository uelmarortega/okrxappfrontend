import type { Task } from "@/types/Task/Task";

export default function useTask() {
    // submit task to through dothis.to api
    function submit(task: Task) {
      return new Promise((resolve, reject) => {
        // create form data
        const form = new Form({
          title: task.title,
          start_date: task.start_date,
          end_date: task.due_date,
          status: task.status,
        })

        form.post(`${import.meta.env.VITE_DTT_API_URL}/api/tasks`)
        .then(({ data }: any) => {
          resolve(data)
        })
        .catch(reject)
      })
  }

  return {
    submit
  }
}