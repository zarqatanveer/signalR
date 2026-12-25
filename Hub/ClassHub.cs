using Microsoft.AspNetCore.SignalR;
namespace SignalR.Hubs
{
    public class ClassHub:Hub
    {
        public async Task JoinRoom(string roomName,string user)
        {
            await Groups.AddToGroupAsync(Context.ConnectionId, roomName);
            await Clients.OthersInGroup(roomName).SendAsync("UserJoined",user);
            await Clients.Caller.SendAsync("ReceiveMessage","Welcome");
        }

        public async Task SendToRoom(string roomName, string user,string message)
        {
            await Clients.Group(roomName).SendAsync("ReceiveMessage",user,message);
        }
    }
}        
          
           
       

       
         
        
    
