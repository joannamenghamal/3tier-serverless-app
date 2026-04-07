import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand, ScanCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({});
const dynamodb = DynamoDBDocumentClient.from(client);

export const handler = async (event) => {
    const method = event.requestContext?.http?.method || event.httpMethod;

    // POST /items
    if (method === "POST") {
        const body = JSON.parse(event.body || "{}");

        await dynamodb.send(new PutCommand({
            TableName: "items-table",
            Item: {
                id: Date.now().toString(),
                name: body.name,
                age: body.age
            }
        }));

        return {
            statusCode: 200,
            body: JSON.stringify({ message: "Item saved" })
        };
    }

    // GET /items
    if (method === "GET") {
        const result = await dynamodb.send(new ScanCommand({
            TableName: "items-table"
        }));

        return {
            statusCode: 200,
            body: JSON.stringify(result.Items)
        };
    }

    return {
        statusCode: 404,
        body: JSON.stringify({ error: "Route not found" })
    };
};