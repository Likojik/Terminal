import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
data = int

def main():
    if data == 1:
        os.system("cd C:/Users/aleks/OneDrive/Рабочий стол/new-project-react")
        os.system("npm run dev")
    elif data == 0:
        print("Операция отменена")

while data == int:
    print("Производить ли запуск локального сервера? (1 - Да/ 0 - Нет)")
    try:
        data = int(input(">"))
    except ValueError:
        print("ОШИБКА! ВВЕДИТЕ ЧИСЛО!")
    if data == 1:
        print("Операция начинает обрабатываться")
    elif data == 0:
        print("Получение отказа об выполнении операции")
    else:
        print("ОШИБКА! ВВЕДИТЕ 1 ИЛИ 0!")
    main()
        

while True:
    input()