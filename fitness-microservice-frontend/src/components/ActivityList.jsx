import { Card, CardContent, Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getActivities } from "../services/api";

const ActivityList = () => {
  const [activities, setActivities] = useState([]);
  const navigate = useNavigate();

  const fetchActivities = async () => {
    try{
        const response = await getActivities();
        setActivities(response.data);
    } catch(error){
      console.error("Failed to fetch activities:", error);
    }
  }

  useEffect(() => {
    fetchActivities();
  },[])
  return (
    <Grid container spacing={2}>
      {activities.map((activity) => (
        <Grid container spacing={{xs:2, md:3}} columns={{xs:4, md:12, sm:8}}>
          <Card sx={{cursor:'pointer'}} onClick={()=> navigate(`/activities/${activity.id}`)}>
            <CardContent>
              <Typography variant="h6">{activity.type}</Typography>
              <Typography variant="h6">Duration: {activity.duration}</Typography>
              <Typography variant="h6">Calories: {activity.caloriesBurned}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ActivityList;
