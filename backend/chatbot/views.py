from rest_framework.decorators import api_view
from rest_framework.response import Response
from .service import chatbot_response

@api_view(['POST'])
def chat(request):
    user_query = request.data.get("message")

    if not user_query:
        return Response({"error": "No message provided"}, status=400)

    response = chatbot_response(user_query)

    return Response(response)