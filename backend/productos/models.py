from django.db import models

class Producto(models.Model):
    nombre = models.CharField(max_length=100)   
    cantidad = models.PositiveIntegerField(default=0)
    registro = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nombre