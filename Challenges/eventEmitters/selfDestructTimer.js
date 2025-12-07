// Challenge 1: The "Self-Destruct" Timer
// Topic: useEffect, setInterval, Cleanup
//
// The Task: Create a component called Countdown.
//
// It starts at 10.
//
// It decreases by 1 every second.
//
// When it hits 0, it should stop counting (clear the interval).
//
// Crucial: If I navigate away (unmount) while it's at "7", the timer must stop running in the background.

const TestComponent = () => {
  
  const [count,setCount] = useState(10);

  useEffect(()=>{

    const timer = setInterval(()=>{

      setCount((prevCount)=>{
        if(prevCount <=1){
          clearInterval(timer);
          return 0;
        }
        else{
          return prevCount-1;
        }
      })
    },1000)

    // unmounting
    return () => clearInterval(timer);

  },[count])


  return (
  <View>
      <Text>Counter</Text>
      <Text>{count}</Text>
    </View>
  )
}


