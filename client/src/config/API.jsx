import axios from "axios";

const instance = await axios.create({
    baseURL:"http://localhost:3000"
})

export default instance