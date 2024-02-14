import { google } from "googleapis";
import { getRandomInt } from "../helpers";

process.env.GOOGLE_APPLICATION_CREDENTIALS = `${process.cwd()}/app/secrets.json`;
const auth = await google.auth.getClient({
  scopes: ["https://www.googleapis.com/auth/spreadsheets"],
});
const sheets = google.sheets({ version: "v4", auth });

export const userFields = [
  "id",
  "name",
  "email",
  "password",
  "status",
  "token",
  "token_expire_at",
  "created_at",
  "updated_at",
];
export const transactionFields = [
  "id",
  "user_id",
  "category",
  "type",
  "currency",
  "value",
  "date",
  "status",
  "description",
];

function formatPutData({ data, fields }) {
  let val = [];
  fields.map((f) => val.push(data[f]));
  return [val];
}

function formatGetData(data) {
  const col_names = data[0];
  let responseData = [];
  for (let i = 1; i < data.length; i++) {
    let formattedData = { position: i + 1 };
    for (let j = 0; j < data[i].length; j++) {
      formattedData[col_names[j]] = data[i][j];
    }
    responseData.push(formattedData);
  }
  return responseData;
}

export async function getData({ table }) {
  const range = `${table}!A1:Z1000000`;
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.SHEET_ID,
    range,
  });
  return formatGetData(response.data.values);
}

export async function putData({ table, data, fields }) {
  const range = `${table}!A1:Z1000000`;
  const response = await sheets.spreadsheets.values.append({
    spreadsheetId: process.env.SHEET_ID,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [...formatPutData({ data, fields })],
    },
  });
  response.data.updates;
}

export async function deleteData({ table, position, fields }) {
  let columnPosition = String.fromCharCode(
    97 + fields.indexOf("status")
  ).toUpperCase();
  const range = `${table}!${columnPosition}${position}`;
  const response = await sheets.spreadsheets.values.update({
    spreadsheetId: process.env.SHEET_ID,
    range,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      majorDimension: "ROWS",
      values: [[0]],
    },
  });
  response.data.updates;
}

export async function createTransactionSheet({ user }) {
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
                values: transactionFields.map((tf) => {
                  return {
                    userEnteredValue: {
                      stringValue: tf,
                    },
                  };
                }),
              },
            ],
          },
        },
      ],
    },
    spreadsheetId: process.env.SHEET_ID,
  });
}
