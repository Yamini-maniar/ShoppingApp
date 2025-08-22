import axios from 'axios'

const axiosInstance = axios.create({
  baseURL: 'https://shopping-site-data-default-rtdb.firebaseio.com',
  timeout: 1 * 60 * 1000
})

const APICall = async (method = 'post', body, url = null, headers = null, formData = false) => {
  const config = {
    method: method.toLowerCase()
  }
  if (url) {
    config.url = url
  }
  if (body && formData) {
    // config.data = Utility.getFormData(body)
    config.data = body
  } else if (body) {
    config.data = JSON.stringify(body)
  } else {
    config.data = body
  }

  if (headers) {
    config.headers = headers
  }

  return new Promise((resolve, reject) => {
    axiosInstance(config)
      .then((res) => resolve(res))
      .catch((error) => {
        reject(error)
      })
  })
}

export default APICall
