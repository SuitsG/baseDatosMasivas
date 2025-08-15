import http from 'http';



export function makeServer(userService){
    return http.createServer(async (req, res)=>{
        try {
            if (req.method === 'GET' && req.url === '/users'){
                
            }
        }
    })
}