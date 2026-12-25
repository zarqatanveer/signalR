using Microsoft.AspNetCore.SignalR;
namespace SignalR.Hubs
{
    public class HelpHub : Hub
    {
        public async Task JoinAsAdmin()
        {
            await Groups.AddToGroupAsync(Context.ConnectionId,"Admins");
 
        }
        public async Task AskQuestion(string user, string question) { 
        
            await Clients.Caller.SendAsync("QuestionSent");
            await Clients.Group("Admins").SendAsync("ReceiveQuestion",user,question,Context.ConnectionId);
        }

        public async Task ReplyToStudent(string connectionId, string reply)
        {
            await Clients.Client(connectionId).SendAsync("ReceiveReply", reply);
        }
    }
}








