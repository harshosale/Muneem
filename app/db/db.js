import { google } from "googleapis";
import { getRandomInt } from "../helpers";

process.env.GOOGLE_APPLICATION_CREDENTIALS = `${process.cwd()}/app/secrets.json`;

function formatGetData(data) {
  const col_names = data[0];
  let responseData = [];
  for (let i = 1; i < data.length; i++) {
    let formattedData = {};
    for (let j = 0; j < data[i].length; j++) {
      formattedData[col_names[j]] = data[i][j];
    }
    responseData.push(formattedData);
  }
  return responseData;
}

export async function getData() {
  const auth = await google.auth.getClient({
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const range = `users!A1:Z10`;
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SHEET_ID,
    range,
  });
  return formatGetData(response.data.values);
}

function formatPutData(data) {
  let fields = ["id", "name", "email", "password", "token"];
  let val = [];
  fields.map((f) => val.push(data[f]));
  return [val];
}

export async function putData({ user }) {
  const auth = await google.auth.getClient({
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const range = `users!A1:Z10000`;
  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.SHEET_ID,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [...formatPutData(user)],
    },
  });
  response.data.updates;
}

export async function createSheet({ user }) {
  const auth = await google.auth.getClient({
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });

  let sheetId = getRandomInt(1000000);
  const response = await sheets.spreadsheets.batchUpdate({
    requestBody: {
      requests: [
        {
          addSheet: {
            properties: {
              title: user.email,
              sheetId: sheetId,
            },
          },
        },
        {
          appendCells: {
            fields: "userEnteredValue, userEnteredFormat",
            sheetId: sheetId,
            rows: [
              {
                values: [
                  { userEnteredValue: { stringValue: "id" } },
                  { userEnteredValue: { stringValue: "user_id" } },
                  { userEnteredValue: { stringValue: "category" } },
                  { userEnteredValue: { stringValue: "type" } },
                  { userEnteredValue: { stringValue: "value" } },
                  { userEnteredValue: { stringValue: "description" } },
                ],
              },
            ],
          },
        },
      ],
    },
    spreadsheetId: process.env.SHEET_ID,
  });
}

export async function getTransactionsData({ user }) {
  const auth = await google.auth.getClient({
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const range = `${user.email}!A1:Z1000`;
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SHEET_ID,
    range,
  });
  return formatGetData(response.data.values);
}

export async function putTransactionsData({ user, transaction }) {
  const auth = await google.auth.getClient({
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const range = `${user.email}!A1:Z1000000`;
  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.SHEET_ID,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [...formatPutTransactionData(transaction)],
    },
  });
  response.data.updates;
}

function formatPutTransactionData(data) {
  let fields = ["id", "user_id", "category", "type", "value", "description"];
  let val = [];
  fields.map((f) => val.push(data[f]));
  return [val];
}
