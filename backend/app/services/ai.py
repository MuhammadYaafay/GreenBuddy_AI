import asyncio
import random

async def simulate_diagnosis(description: str) -> str:
    await asyncio.sleep(1.5)
    responses = [
        'The plant appears to have signs of underwatering based on the visual analysis. Consider increasing watering frequency.',
        'I detect possible nutrient deficiency. Try applying a balanced fertilizer to help the plant recover.',
        'There are mild signs of pest damage visible. Isolate the plant and treat with a gentle pest control solution.',
        'The plant looks healthy overall. Continue with your current care routine.',
        'I notice some stress indicators. Ensure proper lighting and consistent watering schedule.',
    ]
    return random.choice(responses)

async def simulate_chat_response(message: str) -> str:
    await asyncio.sleep(0.8)
    lower_message = message.lower()
    response = "That's a great question! "

    if "water" in lower_message:
        response += "Watering frequency depends on the plant type, soil, and environment. Most tropical plants prefer soil that dries slightly between waterings. Always check the soil moisture before watering!"
    elif "yellow" in lower_message or "dying" in lower_message:
        response += "Yellow leaves can indicate overwatering, underwatering, or nutrient issues. Check the soil moisture first, then consider if the plant is getting appropriate light."
    elif "fertilize" in lower_message or "nutrition" in lower_message:
        response += "Most plants need fertilizing during their growing season (spring and summer). Use a balanced fertilizer every 2-4 weeks. Always follow package instructions!"
    elif "light" in lower_message or "sun" in lower_message:
        response += "Light needs vary by plant. Tropical plants generally prefer bright, indirect light. Direct afternoon sun can sometimes scorch delicate leaves."
    elif "pest" in lower_message or "bug" in lower_message:
        response += "Common plant pests include spider mites and mealybugs. Isolate affected plants and treat with neem oil or insecticidal soap. Increase humidity to deter spider mites."
    else:
        response += "I'm happy to help! Feel free to share more details about your plant care question."

    return response
