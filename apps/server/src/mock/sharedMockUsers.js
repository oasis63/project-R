"use strict";
// faking backend db
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkUserPresence = exports.getMockUserByEmail = exports.getMockUserById = exports.getAllMockUsers = exports.addMockUser = void 0;
// import { User } from "../utils/models";
// import { mockUsers } from "./testDatas/mockUsers";
let users = [
    ...mockUsers,
    // {
    //   userId: "1",
    //   name: "John Doe",
    //   email: "john@mail.com",
    //   password: "$2b$10$qskMtJjMlLJTfInplBk1/OvYLwRZUaoMV3i2AQacKPoNgAuMvvM..",
    // },
    // {
    //   userId: "2",
    //   name: "Jane Smith",
    //   email: "jane@mail.com",
    //   password: "$2b$10$xHycVeVWAy8hptjtR6bW5.NMTSWAV3NN48.Sq76XSmS3J3Ft78DEa", // jane
    // },
];
function addMockUser(newUser) {
    return __awaiter(this, void 0, void 0, function* () {
        users.push(newUser);
    });
}
exports.addMockUser = addMockUser;
function getMockUserById(userId) {
    return users.find((user) => user.userId === userId);
}
exports.getMockUserById = getMockUserById;
function getMockUserByEmail(email) {
    return users.find((user) => user.email === email);
}
exports.getMockUserByEmail = getMockUserByEmail;
function getMockUserByUsername(username) {
    return users.find((user) => user.username === username);
}
function checkUserPresence(email, username) {
    console.log({ email, username });
    const user1 = getMockUserByUsername(username);
    console.log("user1 : ", user1);
    if (username && user1) {
        return {
            message: `Username ${username} already exists. Please choose a different username`,
        };
    }
    const user2 = getMockUserByEmail(email);
    console.log("user2 : ", user2);
    if (email && getMockUserByEmail(email)) {
        return {
            message: `Email ${email} already registered.`,
        };
    }
    return null;
}
exports.checkUserPresence = checkUserPresence;
function updateUser(id, updatedUserData) {
    users = users.map((user) => user.id === id ? Object.assign(Object.assign({}, user), updatedUserData) : user);
}
function getAllMockUsers() {
    return users;
}
exports.getAllMockUsers = getAllMockUsers;
