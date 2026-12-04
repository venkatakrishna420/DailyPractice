import {useState, useEffect} from "react";

export default function CommentsPage() {

    //states for fetching a comment
   const [comments, setComments ] = useState([]);
   const [loading , setLoading] = useState(false);
   const [error , setError] = useState('')


   //states for adding the commments
   const commentRef = useRef(null)
   const [submitting, setSubmitting] = useState(false);
   const [submitError, setSubmitError] = useState(null)


   useEffect(()=>{
    const fetchingComments = async ()=>{
         setLoading(true);
         setError(null)

         try{
            const response = await fetch('/api/comments')
            const data = await response.json()
            setComments(data)
         }catch(err){
            setError('something went wrong ')
         } finally{
            setLoading(false)
         }
    }
   fetchingComments}, [])

   useEffect(()=> {
       // keyBoard listener to add the comments by the command ctrl + Enter.
       const listener = async (e)=>{
        if(e.key === 'Enter' && e.ctrlKey){
            setSubmitting(true)
            setSubmitError(null)
        }
        try {
            const response = await fetch('api/comment', {
                method: 'POST',
                body : JSON.stringify(commentRef.current?.value)
            })
            const data=await response.json();
            setComments((comments) => [...comments, data]) ;

        }catch{
            setSubmitError("something went wrong while adding comment")
        } finally {
            setSubmitting(false)
        }
       }
   
   //Add eventlistners
   window.addEventListener('keydown', listener);

   return () => {
       window.removeEventListener('keydown', listener)
   };
}, [])

  // add more
}