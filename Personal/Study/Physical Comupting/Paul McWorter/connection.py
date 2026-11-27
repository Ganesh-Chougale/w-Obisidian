# connect to internet & grab some data
import network
from time import sleep
import urequests

wlanObj = network.WLAN(network.STA_IF)

wlanObj.active(True)

wlanObj.connect('WIFI NAME', 'WIFI PASSWORD')

while wlanObj.isconnected == False:
    print("connecting . . .")
print('Congratulations, You are connected!')    

astronauts = urequests.get('http://api.open-notify.org/astros.json').json()

print(astronauts)


# Task: print local location, time, surnise, present temprature, Barometric Pressure, Relative Humidity, Weather Conditions, Wind