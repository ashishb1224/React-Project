import conf from "../conf/conf";
import { Client, TablesDB, Account, ID } from "appwrite";

export class AuthService {
  Client = new Client();
  Account;

  constructor() {
    this.Client.setEndpoint(conf.appwriteurl).setProject(
      conf.appwriteProjectId,
    );
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.Account.create(
        ID.unique(),
        email,
        password,
        name,
      );
      if (userAccount) {
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      console.log(error);
    }
  }
  async login({ email, password }) {
    try {
      return await this.Account.createEmailSession(email, password);
    } catch (error) {
      console.log(error);
    }
  }

  async getcurrentUser() {
    try {
      return await this.Account.get();
    } catch (error) {
      console.log("appwrite service :: getCurrentUser :: eroor", error);
    }
    return null;
  }

  async logout() {
    try {
      await this.Account.deleteSessions("all");
    } catch (error) {
      console.log("appwrite service :: getCurrentUser :: eroor", error);
    }
  }
}

const authService = new AuthService();

export default authService;
