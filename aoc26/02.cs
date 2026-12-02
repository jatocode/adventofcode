#!/usr/bin/env dotnet

using System;
using System.IO;

var data = File.ReadAllText(args[0]);
const string colors = "roygbvroygbv";

var program = data.Split('\n')[0];
var current = 'r';
var distance = 0;

foreach (var next in program)
{
    var currentIndex = colors.IndexOf(current);
    var nextIndex = colors.IndexOf(next, currentIndex + 1);
    var travel = nextIndex - currentIndex;
    distance += travel;
    current = next;
}

Console.WriteLine($"Part 1: {distance}");