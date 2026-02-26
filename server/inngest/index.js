import { Prisma } from "@prisma/client";
import { Inngest } from "inngest";
import  Prisma  from "../configs/prisma.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "project-management" });

// inngest function to save user data to a database
const syncUserCreation = InngestFunctionReference.createfunction(
  {id: 'sync-user-from-clerk'},
  {event: 'clerk/user.created'},
  async ({ event })=>{
    const {data} = event 
    await Prisma.User.create({
      data: {
        id: data.id,
        email: data?.email_address[0]?.email_addres,
        name: data?.first_name + " " + data?.last_name,
        image: data?.image_url, 

      
      }
    })
  }
)

// inngest function to delete user from database
const syncUserDeletion = InngestFunctionReference.createfunction(
  {id: 'delete-user-with-clerk'},
  {event: 'clerk/user.created'},
  async ({ event })=>{
    const {data} = event 
    await Prisma.User.delete({
     where:{
      id: data.id,

     }
    })
  }
)

// inngest function to update user data in database
const syncUserUpdation = InngestFunctionReference.createfunction(
  {id: 'update-user-from-clerk'},
  {event: 'clerk/user.created'},
  async ({ event })=>{
    const {data} = event 
    await Prisma.User.update({
      where:{
        id: data.id
      },
      data: {
        email: data?.email_address[0]?.email_addres,
        name: data?.first_name + " " + data?.last_name,
        image: data?.image_url, 

      
      }
    })
  }
)


// Create an empty array where we'll export future Inngest functions
export const functions = [
  syncUserCreation,
  syncUserDeletion,
  syncUserUpdation
]; 