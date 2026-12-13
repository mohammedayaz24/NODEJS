import React, { useState,useEffect } from 'react'
import axios from 'axios'

const Feed = () => {

    const [posts, setPosts] = useState([
        {
            _id:"1",
            image:"https://ik.imagekit.io/mohammedayaz24/default-image.jpg?updatedAt=1797153739834",
            caption:"This is a sample caption for the first post."
        }
    ])

    useEffect(() => {

        axios.get("http://localhost:3000/posts")
            .then((res) => {
                setPosts(res.data.posts)
            })
    },[])



  return (
    <section className='feed'>
        {
            posts.length >0 ? (
                posts.map((post) => (
                    <div key={post._id} className='post'>
                        <img src={post.image} alt={post.caption}/>
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <p>No posts available.</p>
            )
        }
    </section>
  )
}

export default Feed