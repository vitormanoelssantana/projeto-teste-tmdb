import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.themoviedb.org/3/',
  headers: {
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI0YTQ1NGJhYTAwMjMyYzY4ZjJhMmQ3MWRlYzQ3ZjU3YSIsIm5iZiI6MTc2MDQ1MjcyOC40NjIwMDAxLCJzdWIiOiI2OGVlNjA3ODBhNDBlNzNiZmRhMjFlM2IiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.iMODTM7EjjoGvcx3ulYF7eWqzi98CyBMw86viVtn5VU',
  },
});

export default api;