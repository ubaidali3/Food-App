import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchFood } from "../redux/foodSlies";

import FoodHeader from "../components/FoodHeader";
import FoodHero from "../components/FoodHero";
import FoodInfo from "../components/FoodInfo";
import FoodStats from "../components/FoodStats";
import Ingredients from "../components/Ingredients";
import Instructions from "../components/Instructions";

const FoodDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { food, loading } = useSelector((state) => state.food);

  const data = food.find((item) => item.id === Number(id));

  useEffect(() => {
    if (food.length === 0) {
      dispatch(fetchFood());
    }
  }, [dispatch, food.length]);

  if (loading || !data) {
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      <FoodHeader name={data.name} />
      <FoodHero image={data.image} name={data.name} />
      <FoodInfo data={data} />
      <FoodStats data={data} />
      <Ingredients ingredients={data.ingredients} />
      <Instructions instructions={data.instructions} />
    </div>
  );
};

export default FoodDetails;