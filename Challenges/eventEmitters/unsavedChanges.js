// The Task: Create a component NoteTaker.
//
// It has a TextInput where the user types a note.
//
// If the text box is Empty, the Android Back button works normally (exits app/screen).
//
// If the text box has Any Text, the Back button is BLOCKED (does nothing or logs "Blocked").
//
// You must handle the event listener correctly.


const Notes = () => {

  const [notes,setNotes] = useState('');

  useEffect(()=>{
   const backHandler = BackHandler.eventEmitter('onHardwareBackPress',()=>{
      if(notes.length == 0){
        return false;
      }
      else{
        Alert.alert('Your notes is not empty');
        return true;
      }
    }) 

    return ()=> backHandler.remove();

  },[notes])

  return (
  <View>
      <TextInput onChangeText={(text)=>{
        setNotes(text); 
      }}
      placeHolder={'Enter your notes'}
      />
    </View>
  )
}
