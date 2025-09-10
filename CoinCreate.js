import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FetchData } from "./slicer1";
import CoinCard from "./CoinCard";

// We have to call Fetchdata

export default function CoinCreate(){

    const dispatch = useDispatch();
    const {data, loading, error} = useSelector((state)=> state.slice1)

    useEffect(()=>{
        dispatch(FetchData(20))
    }, [])

    // Display information of 20 user
    if(loading){
        <h1>Data is loading</h1>
    }
    if(error){
        <h1>Error Occured </h1>
    }

    return(
        <>
        <div style={{display:"flex", justifyContent:"center", flexWrap:"wrap"}}>
            {data.map((value)=><CoinCard key={value.id} coin={value}></CoinCard>)}
        </div>
        </>
    )

}