import { getData } from "./api.js";

export function getMentors(limit = 6, skip = 0) {
    return getData(`/users?limit=${limit}&skip=${skip}`);
}

export function getMentorById(id) {
    return getData(`/users/${id}`);
}