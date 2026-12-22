import { Hono } from "hono";

export const api = new Hono();

api.post("/users/login", (ctx) => {
    return ctx.json({
        email: "",
        token: "",
    });
});

api.get("/servers", async (ctx) => {
    const response = await fetch("https://api.minehut.com/servers?limit=20");
    const {
        total_players: playerCount,
        total_servers: serverCount,
        servers: apiServers
    } = await response.json() as any;

    return ctx.json({
        servers: apiServers.map((apiServer: any) => ({
            _id: apiServer.staticInfo._id,
            name: apiServer.name,
            player_count: apiServer.playerData.playerCount,
            rank_full: {
                maxPlayers: apiServer.maxPlayers,
            },
        })),
        total_players: playerCount,
        total_servers: serverCount,
    });
});

api.get("/servers/status", async (ctx) => {
    return ctx.json({
        server_name: "test",
        online: !1,
        player_count: 0,
        max_players: 4,
    });
});

api.get("/servers/server_data", async (ctx) => {
    return ctx.json({
       name: "test",
    });
})
