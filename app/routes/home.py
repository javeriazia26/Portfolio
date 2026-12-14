import os, requests

from flask import Blueprint, abort, jsonify, render_template

home_bp = Blueprint('home', __name__)

@home_bp.route('/')
def home():
    return render_template('home.html')
