import qrcode
from datetime import date

today = date.today()

qr_data = f"CLASS101_{today}"

img = qrcode.make(qr_data)

img.save("qr.png")

print("QR Generated Successfully!")

print("QR Data :", qr_data)