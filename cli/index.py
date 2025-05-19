from morse_latin import morse_to_latin
from latin_morse import latin_to_morse

def display_menu():
    """Display the main menu."""
    print("Morse Code Translator")
    print("---------------------")
    print("1. Latin to Morse")
    print("2. Morse to Latin")

def get_user_choice():
    """Get the user's choice."""
    while True:
        try:
            choice = int(input("Choose an option (1 or 2): "))
            if choice in [1, 2]:
                return choice
            else:
                print("Invalid option. Please choose 1 or 2.")
        except ValueError:
            print("Invalid input. Please enter a number.")

def main():
    display_menu()
    choice = get_user_choice()
    
    if choice == 1:
        latin_text = input("Enter Latin text: ")
        print("Morse code:", latin_to_morse(latin_text))
    else:
        morse_code = input("Enter Morse code (use space between letters, double space between words): ")
        print("Translated text:", morse_to_latin(morse_code))

if __name__ == "__main__":
    main()