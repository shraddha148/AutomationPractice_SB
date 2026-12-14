import {test} from '../../Fixtures/baseFixture';

test.describe("Fixture Example", async() => {
    test("Test Case 1", ({credentials}) => {
        console.log("Username: ", credentials.username);
        console.log("Password: ", credentials.password);
    });
    test("Test Case 2", ({credentials}) => {
        console.log("Username: ", credentials.username);
        console.log("Password: ", credentials.password);
    });
    test("Test Case 3", ({credentials}) => {
        console.log("Username: ", credentials.username);
        console.log("Password: ", credentials.password);
    });
})