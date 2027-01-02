import { useState} from 'react';
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages}) {
         const [inputText, setInputText] = useState('');
         const [isLoading, setIsLoading] = useState(false);
 
         function saveInputText(event){
           setInputText(event.target.value);
         }
 
         async function sendMessage() {
          
           if(isLoading || inputText == ''){  //if its loading wait for the response and 
             return;                           //and dont allow for new message
           }
           
           setIsLoading(true);
 
           setInputText('');
 
           const newChatMessages = [
             ...chatMessages,
             {
               message: inputText,
               sender: 'user',
               id: crypto.randomUUID()
             }
           ];
 
           setChatMessages([       //show loading after message send and when robot message await
             ...newChatMessages,
             {
               message: 'Loading...',
               sender: 'robot',
               id: crypto.randomUUID()
             }
           ])
 
           const response = await Chatbot.getResponseAsync(inputText);
 
           setChatMessages([
             ...newChatMessages,
             {
               message: response,
               sender: 'robot',
               id: crypto.randomUUID()
             }
           ])
 
           setIsLoading(false);
         }
 
         function handleKeyDown(event){           // when click Enter after writting on the textbox it will auto appear on down 
           if(event.key == 'Enter'){
             sendMessage();
           }else if(event.key == 'Escape'){
             setInputText('');
           }
         }
         
 
         return(
           <div className="chat-input-container">
             <input 
               placeholder="Send a message to Chatbot" 
               size="30" 
               onChange={saveInputText}
               onKeyDown={handleKeyDown} 
               value={inputText}
               className="chat-input"
             />
             <button onClick={sendMessage} className="send-button">Send</button>  
           </div>
         )
}