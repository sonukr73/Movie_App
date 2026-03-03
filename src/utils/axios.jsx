import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
  timeout: 10000,
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMjE0ZTk2NjNlNmExODE5ODRkNTVmY2IwMWVmZmZhYyIsIm5iZiI6MTc3MTQxNzA2MS4zNTAwMDAxLCJzdWIiOiI2OTk1YWRlNTc2YzgwMTU3ZjIxYjAzNDEiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.iBriuXUugy9F3DYiyc9ELtxg8l_REYHSRgx9RuqcnPo'
  }
});

export default instance;
