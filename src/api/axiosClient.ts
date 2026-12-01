import { create, type CreateAxiosDefaults } from "axios";

const options: CreateAxiosDefaults = {
	baseURL: 'http://localhost:3000/api',
	timeout: 10_000
}

export default create(options)