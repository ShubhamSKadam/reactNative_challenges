// Challenge 3: The "Live Feed" (Mock Subscription)
// Topic: subscription, Subscriptions
//
// The Task: Create a component called NotificationLog.
//
// It displays a list of messages (stored in state array).
//
// It listens for a global event called 'new_notification'.
//
// When that event fires, it takes the data (e.g., { message: 'Hello' }) and adds it to the top of the list.
// Use subscription to listen.

const NotificationLog = () => {

  const [notifications,setNotifications] = useState([]);

  useEffect(()=>{

    const subscription = subscription.addListener('new_notification',(eventData)=>{
      setNotifications((prev)=> {
        return [eventData, ...prev];
      })
    })

    // cleanup
    return () => subscription.remove();

  },[notifications])
  
  return (
  <View>
    {notifications.map((item)=>{
        return (
          <View>
            <Text>{item.heading}</Text>
            <Text>{item.subHeading}</Text>
          </View>
          )
        })}
    </View>
  )
}
