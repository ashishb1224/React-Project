import conf from "../conf/conf";
import { Client, ID, Databases, Storage, Query } from "appwrite";

export class Service {
  client = new Client();
  Databases;
  bucket;

  constructor() {
    this.Client.setEndpoint(conf.appwriteurl).setProject(
      conf.appwriteProjectId,
    );
    this.databases = new this.databases(this.client)
    this.bucket = new Storage(this.client) 
  }

  async createPost({title, slug, content , featuredImage, status, userID}){
        try {
            return await this.databases.createDocumnet(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,
                slug,
                {
                    title,
                    content,
                    featuredImage,
                    status,
                    userID,
                }
            )
        } catch (error) {
            console.log(" Appwrite service :: createPost :: error", error);
        }
  }

    async updatePost( slug, {title, content , featuredImage, status}){
            try {
                return await this.databases.updateDocument(
                    conf.appwriteDatabaseID,
                    conf.appwriteCollectionID,
                    slug,
                    {
                        title,
                        content, 
                        featuredImage,
                        status,
                    }
                )
            } catch (error) {
            console.log(" Appwrite service :: createPost :: error", error);
            }
    }

    async deletePost(slug) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,  
                slug
            )
        } catch (error) {
            console.log(" Appwrite service :: deltePost :: error", error);
            return false
        }
    }
    async getPost(slug) {
        try {
            await this.databases.getDocument(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,  
                slug
            )
        } catch (error) {
            console.log(" Appwrite service :: deltePost :: error", error);
            return false
        }
    }

    async getPosts(quries = [Query.equal("status","active")]) {
        try {
            await this.databases.listDocuments(
                conf.appwriteDatabaseID,
                conf.appwriteCollectionID,  
                quries,
            )
        } catch (error) {
            console.log(" Appwrite service :: getPosts :: error", error);
            return false
        }
    }

    // file upload service
    
    async uploadFile(file){
        try {
            return await this.databases.createFile(
                conf.appwriteBucketID,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log(" Appwrite service :: uploadFile :: error", error);
            return false
        }
    }
    async deleteFile(file){
        try {
            await this.databases.deleteFile(
                conf.appwriteBucketID,
                ID.unique(), 
                file
            )
            return true
        } catch (error) {
            console.log(" Appwrite service :: deteleFile :: error", error);
            return false
        }
    }
    getFilePreview(fileId){
        return this.databases.getFilePreview(
            conf.appwriteBucketID,
            fileId
        )
    }
}

const service = new Service();
export default service;
