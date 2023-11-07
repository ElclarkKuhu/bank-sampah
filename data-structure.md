# Bank Sampah

This is the data model for Bank Sampah application.

## permissions

Permissions are used to determine the user's access level. (The higher the number, the higher the access level)

| Column     | Type        | Constraints                                  |
| ---------- | ----------- | -------------------------------------------- |
| id         | INTEGER     | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| name       | VARCHAR(64) | NOT NULL, UNIQUE                             |
| created_at | TIMESTAMP   | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |

## users

Users are the people who use the application. They can be either a waste bank admin or a user who wants to deposit or withdraw their credits.

| Column      | Type         | Constraints                                  |
| ----------- | ------------ | -------------------------------------------- |
| id          | INTEGER      | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| name        | VARCHAR(255) | NOT NULL                                     |
| email       | VARCHAR(255) | NOT NULL, UNIQUE                             |
| avatar      | TEXT         |                                              |
| password    | TEXT         | NOT NULL                                     |
| credits     | INTEGER      | NOT NULL, DEFAULT 0                          |
| permission  | INTEGER      | NOT NULL, DEFAULT 1                          |
| created_at  | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |
| updated_at  | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |
| FOREIGN KEY | permission   | REFERENCES permissions(id) ON DELETE CASCADE |

## sessions

Sessions are used to determine whether a user is logged in or not. A session is created when a user logs in and is destroyed when the user logs out.
it has a expiry time hardcoded on the server side.

| Column      | Type         | Constraints                                  |
| ----------- | ------------ | -------------------------------------------- |
| id          | INTEGER      | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| user_id     | INTEGER      | NOT NULL                                     |
| token       | VARCHAR(255) | NOT NULL, UNIQUE                             |
| permission  | INTEGER      | NOT NULL, DEFAULT 1                          |
| created_at  | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |
| FOREIGN KEY | user_id      | REFERENCES users(id) ON DELETE CASCADE       |

## waste_banks

In this table, we store the list of waste banks that are registered in the application.

| Column     | Type         | Constraints                                  |
| ---------- | ------------ | -------------------------------------------- |
| id         | INTEGER      | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| name       | VARCHAR(255) | NOT NULL, UNIQUE                             |
| address    | TEXT         | NOT NULL                                     |
| latitude   | FLOAT        | NOT NULL                                     |
| longitude  | FLOAT        | NOT NULL                                     |
| created_at | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |

## waste_types

In this table, we store the list of waste types that are accepted by the waste banks.

| Column     | Type         | Constraints                                  |
| ---------- | ------------ | -------------------------------------------- |
| id         | INTEGER      | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| name       | VARCHAR(255) | NOT NULL, UNIQUE                             |
| price      | INTEGER      | NOT NULL, DEFAULT 0                          |
| created_at | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |

## deposit_requests

This table stores the deposit requests made by the users. The requests are then processed by the waste bank admin.

| Column        | Type          | Constraints                                  |
| ------------- | ------------- | -------------------------------------------- |
| id            | INTEGER       | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| user_id       | INTEGER       | NOT NULL                                     |
| waste_bank_id | INTEGER       | NOT NULL                                     |
| weight        | INTEGER       | NOT NULL                                     |
| status        | INTEGER       | NOT NULL, DEFAULT 1                          |
| created_at    | TIMESTAMP     | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |
| FOREIGN KEY   | user_id       | REFERENCES users(id) ON DELETE CASCADE       |
| FOREIGN KEY   | waste_bank_id | REFERENCES waste_banks(id) ON DELETE CASCADE |

## deposit_status

This is the list of deposit status that are used to determine the status of a deposit request.

| Column     | Type         | Constraints                                  |
| ---------- | ------------ | -------------------------------------------- |
| id         | INTEGER      | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| name       | VARCHAR(255) | NOT NULL, UNIQUE                             |
| created_at | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |

## deposit_items

This table stores the list of waste items that are deposited by the users.

| Column             | Type               | Constraints                                       |
| ------------------ | ------------------ | ------------------------------------------------- |
| id                 | INTEGER            | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE      |
| deposit_request_id | INTEGER            | NOT NULL                                          |
| waste_type_id      | INTEGER            | NOT NULL                                          |
| weight             | INTEGER            | NOT NULL                                          |
| created_at         | TIMESTAMP          | DEFAULT CURRENT_TIMESTAMP, NOT NULL               |
| FOREIGN KEY        | deposit_request_id | REFERENCES deposit_requests(id) ON DELETE CASCADE |
| FOREIGN KEY        | waste_type_id      | REFERENCES waste_types(id) ON DELETE CASCADE      |

## withdraw_requests

This table stores the list of withdraw requests made by the users. The requests are then processed by the waste bank admin.

| Column      | Type      | Constraints                                  |
| ----------- | --------- | -------------------------------------------- |
| id          | INTEGER   | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| user_id     | INTEGER   | NOT NULL                                     |
| amount      | INTEGER   | NOT NULL                                     |
| status      | INTEGER   | NOT NULL, DEFAULT 1                          |
| created_at  | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |
| updated_at  | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |
| FOREIGN KEY | user_id   | REFERENCES users(id) ON DELETE CASCADE       |

## withdraw_status

This is the list of withdraw status that are used to determine the status of a withdraw request.

| Column     | Type         | Constraints                                  |
| ---------- | ------------ | -------------------------------------------- |
| id         | INTEGER      | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| name       | VARCHAR(255) | NOT NULL, UNIQUE                             |
| created_at | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |

## withdraw_provider

This is the list of withdraw providers that are used to determine the withdraw provider of a withdraw request.

| Column     | Type         | Constraints                                  |
| ---------- | ------------ | -------------------------------------------- |
| id         | INTEGER      | PRIMARY KEY, AUTOINCREMENT, NOT NULL, UNIQUE |
| name       | VARCHAR(255) | NOT NULL, UNIQUE                             |
| created_at | TIMESTAMP    | DEFAULT CURRENT_TIMESTAMP, NOT NULL          |
