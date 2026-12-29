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

    test("POST Request - Create new object entry", async({request})=> {
        const payload = {
                "name": "Apple MacBook Pro 16",
                "data": {
                    "year": 2019,
                    "price": 2349.99,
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

    test("GET Request - sqatools invalid parameters", async({request})=> {
        const response = await request.get("https://sqatools.in/wp-json/sqa-api/v1/people?page=2&per_page=5")
        const responseJSON = await response.json()
        const status = response.status()
        console.log('Response JSON:', responseJSON)
        console.log('Status:', status)

    })

    test("PUT Request - Update existing object entry", async({request})=> {

        const payload = {
                name: "My phone",
                data: {
                    "color": "Red",
                    "storage": "256GB"
                }
            }
        const headers = {
            "Content-Type": "application/json"
        }
        const response = await request.put("https://sqatools.in/wp-json/sqa-api/v1/objects/demo-69ybs5", {
            data: payload,
            headers: headers
        });
        await expect(response).toBeOK()
        const responseJSON = await response.json()
        const status = response.status()
        console.log('Response JSON:', responseJSON)
        console.log('Status:', status)
    });

    test("DELETE Request - Add object entry using PUT and delete it", async({request})=> {
        const payload = {
                    "name": "My phone",
                    "data": {
                        "color": "black",
                        "storage": "128GB"
                    }}
        const headers = {
            "Content-Type": "application/json"
        }  

        const response = await request.put("https://sqatools.in/wp-json/sqa-api/v1/objects/demo-69ybs5", {
            data: payload,
            headers: headers
        });
        await expect(response).toBeOK()
        console.log('Response JSON:', await response.json())
        console.log('Status:', response.status())

        const dltResponse = await request.delete("https://sqatools.in/wp-json/sqa-api/v1/objects/demo-69ybs5")
        await expect(dltResponse).toBeOK()
        console.log('Delete Status:', dltResponse.status())

    });
});