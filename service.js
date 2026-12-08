const BASE_URL = "https://fvjlramqvxcyamfldgnc.supabase.co/rest/v1/";
const PUBLIC_KEY = "sb_publishable_z5l3EQiTaWsdGOAILYoIxA_MzRnZr69"
const HEADERS = {
    apikey: PUBLIC_KEY,
    "Content-Type": "application/json",
};

export const userService = {
    async getUsers() {
        const res = await fetch(BASE_URL + "user", {
            method: "GET",
            headers: HEADERS,
        });
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        return data;
    },

    async createUser(Name) {
        console.log(typeof Name);
        const res = await fetch(BASE_URL + "user", {
            method: "POST",
            headers: { ...HEADERS, Prefer: "return=representation" },
            body: JSON.stringify({ Name })
        });        
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        return data;
    }
}
