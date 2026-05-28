// this iife updates the copyright year in the footer
(function(){
	let now = new Date();
	let span = document.querySelector("footer span");
	span.innerHTML = now.getFullYear();
})();

// ---------------------------------------------------------
// JQUERY PLUGINS
// plugins are a really fun way to work with jQuery. They offer the ability to include some functionality on your site that isn't built into the library itself, but that other developers have found useful. Things like slideshows, color pickers, form validtion options, and tons of other types of plugins are available through npm

// we're going to try out a color picker plugin from the registry, the link to this plugin can be found below
// https://www.npmjs.com/package/spectrum-colorpicker
// documentation - http://bgrins.github.io/spectrum/

// there are two links given for the CDN, I have copied and pasted the one for the CSS into the "Stuff for <head>" section of the HTML settings for this pen, but I performed a seaarch for the "spectrum color picker" in the external libraries for JS and added the plugin to the pen that way. For your own projects, you could download or use the CDN

// there are a lot of code examples in the documentation for this plugin, so after looking through those, I chose the one that I liked, and used that as the start of my code. I added the HTML first, then the jQuery they require goes below
// I also read through the documentation after I got the plugin on the page to see how I could remove the buttons (I didn't like the way they looked and didn't need them anyway), how I could get this to return hex values, and which events I could listen for/how to attch handlers.
// TO DO
$("#flat").spectrum({
	preferredFormat:"hex3",
	flat: true,
	showInput: true,
	color:"#bf3636",
	showButtons: false,
	move: function(color){
		let root = document.documentElement;
		let newColor = color.toHexString();
		root.style.setProperty("--svg", newColor);
	}
})
// they also show multiple ways that you can attach event handlers and list/show the different events you can listen for near the bottom of the page. I am demonstrating both how to add them outside of the code here and inside, where I added the color picker to the page
$("#flat").on("dragstart.spectrum", function(e, color){
	//variable to hold the document root to allow us to edit the CSS on the page later with variables
	let root = document.documentElement;
	// converts the color as it's being picked in the picker to a hex string, saves in a variable
	let newColor = color.toHexString();
	// changes the value of the variable being used to set the fill and stroke color of the svg in this section
	root.style.setProperty("--svg", newColor);
});

// TO DO
$("#flat").on("dragstop.spectrum", function(e, color){
	//variable to hold the document root to allow us to edit the CSS on the page later with variables
	let root = document.documentElement;
	// converts the color as it's being picked in the picker to a hex string, saves in a variable
	let newColor = color.toHexString();
	// changes the value of the variable being used to set the fill and stroke color of the svg in this section
	root.style.setProperty("--svg", newColor);
});

// ---------------------------------------------------------
// JQUERY UI
// as the page and your zyBook says, jQuery UI is a collection of plugins grouped into four categories (listed on the page). You've seen me use some of these throughout this course. All of the tabs I've used to shorten page lengths were custom styled jQuery tabs, I had a spinner widget on our jQuery API activity as well. The accordion widget is also very useful, and these are well-documented and very easy to implement on your site
// NOTE WHAT I MENTION IN THAT SECTION: you do have to have the CSS files and multiple JS files to get jQuery UI to work. There are also image/icon files. Be sure to include those things when you implement these plugins

// https://jqueryui.com/accordion
// let's implement an accordion in this section of the page. We'll go ahead and try the default version
// notice the pattern they show for the HTML, and notice the pattern I've used instead. Yes, they show headings and divs contained within a div, but that doesn't mean that you're prevented from using semantic containers if you'd prefer to. jQuery is also adding aria attrbutes for us to the elements inside of the outer container to make them more accessible
// TO DO
$("#accordion").accordion();
// as long as you understand the pattern you need to follow for the HTML and you make sure to include all of the necessary files, getting a jQuery accordion or other widget working on your page is quick and easy. The only CSS I edited here was the padding on the inner sections, because the default styling was making them wider than the headings. To fix that, I right-clicked on one of the containers to inspect it, copied the selector that was being used to target that element from the styles pane in the dev tools, and changed the padding styles in my CSS


// ---------------------------------------------------------
// JQUERY ANIMATIONS
// we learned about effects and animation with jQuery, and jQuery UI takes that further, allowing us to animate things like color. (color animation documentation is on GitHub: https://github.com/jquery/jquery-color/)

// let's test out that color animation functionality on an SVG. It will require using some additional code that isn't included in the basic documentation, but that's okay!
// TO DO
$("#animations svg").hover(function(){
		// this will allow us to animate fill properties which aren't enables by defult (this information can be found in the documentation)
	// TO DO
	jQuery.Color.hook( "fill" );
	// TO DO
	$("#path1").animate({
		fill: "#87d036"
	}, "slow");
		$("#path2").animate({
		fill: "#ea842f"
	}, "slow");
	$("#path3").animate({
		fill:"#d71db4"
	}, "slow");
}, function(){
	$("#path1").animate({
		fill: "#ef131f"
	}, "slow");
	$("#path2").animate({
		fill: "#5136d0"
	}, "slow");
	$("#path3").animate({
		fill: "#36d0b8"
	}, "slow");
});


// now let's try another new option with jQuery UI, the switchClass animation. We can switch from one class to another and back again using this option, and can see how it changes our styles
// TO DO
$("#switchClass button").click(function(){
	$("#switchClass p").switchClass("style1", "style2", 4000);
	$("#switchClass p").switchClass("style2", "style1", 4000);
});


// ---------------------------------------------------------
// JQUERY UI WIDGETS
// we've already tried out one jQueri UI widget above with our accordion. Let's go ahead and implement some tabs in this section of the page. We can also try adding some other widgets inside of those tabs for additional practice
// remember, look over the jQuery UI documentation to ensure that you understand how to write your HTML so that it will work with the jQuery, and always include all of the files (jQuery, jQuery UI, jQuery UI CSS files) in order to get everything to work!

// let's make those tabs!
// TO DO
$(function(){
	$(".tabs").tabs();
});

// datepicker - https://jqueryui.com/datepicker/#inline
// additional functionality help here: https://www.nicesnippets.com/blog/jquery-ui-datepicker-on-date-change-event-example
// the datepicker has a lot of options available and different types of functionality, you can look over a lot of examples on the jQuery UI website, but we'll go ahead and implement a version that shows the calendar for the current month at all times, and when the user makes a selection we'll go ahead and dispkay a well formatted version of the date to the screen under our datepicker for them to see
// TO DO
$(function(){
	$("#datepicker").datepicker({
		dateFormat: "DD, MM d, yy",
		onSelect: function(dateText){
		$(this).change();	
		}
	})
	.on("change", function(){
		$("#dateDisplay").html("You have Selected: " + $(this).val());
	})
});

// slider - https://jqueryui.com/slider/#colorpicker
//for the color slider section
// this code has been provided as an example for you, and was pretty much copied from the jQuery website. You can see how changing the sliders changes the color of the award on the same tab
$( function() {

    //variable to hold the hex code
    let hex = "";

    //translates the RGB values from the sliders to hex values
    function hexFromRGB(r, g, b) {
      hex = [
        r.toString( 16 ),
        g.toString( 16 ),
        b.toString( 16 )
      ];

      //creates a hex version of the color from the sliders that is added to the background of the swatch div
      $.each( hex, function( nr, val ) {
        if ( val.length === 1 ) {
          hex[ nr ] = "0" + val;
        }
      });
      return hex.join( "" ).toUpperCase();
    }

    //updates the color in the swatch div
    function refreshSwatch() {
			jQuery.Color.hook("fill");
      let red = $( "#red" ).slider( "value" ),
        green = $( "#green" ).slider( "value" ),
        blue = $( "#blue" ).slider( "value" ),
        hex = hexFromRGB( red, green, blue );
      $( "#award" ).css( "fill", "#" + hex );
    }
 
    //creates the sliders
    $( "#red, #green, #blue" ).slider({
      orientation: "horizontal",
      range: "min",
      max: 255,
      value: 127,
      slide: refreshSwatch,
      change: refreshSwatch
    });
    $( "#red" ).slider( "value", 94 );
    $( "#green" ).slider( "value", 138 );
    $( "#blue" ).slider( "value", 193 );
} );


// dialog - https://jqueryui.com/dialog/
// The dialog here is also provided as an example, and you can find this code on the jQuery site as well. There are a lot of examples and options available for most of the jQuery widgets, plus the ability to add on to the existing functionality and take it further to meet your needs
$( function() {
	$( "#dialog" ).dialog({
		autoOpen: false,
		show: {
			effect: "blind",
			duration: 1000
		},
		hide: {
			effect: "fade",
			duration: 1000
		}
	});

$( "#openDialog" ).on( "click", function() {
	$( "#dialog" ).dialog( "open" );
	});
});