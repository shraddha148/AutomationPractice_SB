import {expect, test} from '@playwright/test'

test.describe("API Automation", () => {
    test("GET Request", async ({request}) => {
        const response = await request.get('https://api.restful-api.dev/objects');
        await expect(response).toBeOK();
        const responseJSON = await response.json();
        const status = response.status();
        console.log('responseJSON:', responseJSON);
        console.log('status:', status);
        expect(responseJSON.length).toBe(13)
    
    });

    test("Create new object entry", async({request})=> {
        const payload = {
                "name": "Apple MacBook Pro 16",
                "data": {
                    "year": 2019,
                    "price": 1849.99,
                    "CPU model": "Intel Core i9",
                    "Hard disk size": "1 TB"
                }
            }

        const headers = {
            "Content-Type": "application/json"
        }
        const response = await request.post("https://api.restful-api.dev/objects", {
            data: payload,
            headers : headers
        })
        await expect(response).toBeOK()
        const responseJSON = await response.json()
        const status = response.status()
        console.log('Response JSON:', responseJSON)
        console.log('Status:', status)

    })

    test("sqatools invalid parameters", async({request})=> {
        const response = await request.get("https://sqatools.in/wp-json/sqa-api/v1/users/1556677887")
        const responseJSON = await response.json()
        const status = response.status()
        console.log('Response JSON:', responseJSON)
        console.log('Status:', status)

    })
});