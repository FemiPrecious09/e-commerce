const Users = [
 {id: 1,username:"Femi Precious", role: "admin", password: "femiolu2345", followers: [], following: []},
 {id: 2, username:"Tunde James", role: "user", password: "tunnyjones@178", followers: [], following: []},
 {id: 3, username:"John Terra", role: "admin", password: "tolufumijoshuaZ34",  followers: [], following: []},
 {id: 4, username:"Akinkunmi Adeola", role: "user", password: "oluremialaoo456", followers: [], following: []}
]

const Posts = [
 {
  id: 1, 
  authorId: 1,
  title:"What matters the Most",
  content: "This is the Question that should bother us every single day. We must always consider what matters most and go for it", 
  likes: [],
  comments: [
   /* {id:1, 
    userId: 1, 
    text: "", 
    createdAt: ""
   } */
  ], 
  createdAt: new Date().toISOString()
 }
]


module.exports = {Users,Posts}