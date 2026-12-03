import {test} from "@playwright/test"

test.describe("@booking Online Booking Website", async()=> {
    test.describe("@hotel Hotel Booking", async()=> {
        test("@smoke Hotel Booking Test1", async()=> {
            console.log("Hotel Booking Testcase 1")
        });

        test("@sanity Hotel Booking Test2", async()=> {
            console.log("Hotel Booking Test2")
        });

        test("@regression Hotel Booking Test3", async()=> {
            console.log("Hotel Booking Test3")
        });
    })

    test.describe("Flight Booking", {tag: '@flight'}, async()=> {
        test("Flight Booking Test1", {tag: '@smoke' }, async()=> {
            console.log("Flight Booking Testcase 1")
        });

        test("Flight Booking Test2", {tag: '@sanity' }, async()=> {
            console.log("Flight Booking Test2")
        });

        test("Flight Booking Test3", {tag: '@regression' }, async()=> {
            console.log("Flight Booking Test3")
        });
    })

    test.describe("Car Booking", {tag: '@car'}, async()=> {
        test("Car Booking Test1", {tag: ['@smoke', '@sanity'] }, async()=> {
            console.log("Car Booking Testcase 1")
        });

        test("Car Booking Test2", {tag: '@sanity' }, async()=> {
            console.log("Car Booking Test2")
        });

        test("Car Booking Test3", {tag: '@regression' }, async()=> {
            console.log("Car Booking Test3")
        });
    })

})