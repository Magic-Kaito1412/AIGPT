using Microsoft.AspNetCore.Mvc;

namespace AIGPT.Controllers
{
    public class ChatController : Controller
    {
        public IActionResult chatbot()
        {
            return View();
        }
    }
}
