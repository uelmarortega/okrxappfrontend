import jQuery from "jquery";
/**
 * Represents UnickZoom
 * @constructor
 * @param {string} target - This is the targeted element selector
 */
function UnickZoom(target) {
    this.currentNode;
    this.container;
    this.zoomable;
    this.zoom = 1000;
    this.transition = 500
    this.highlightClass = 'highlight'

    this.mouse_coordinates = {}
    this.zoom_coordinates = {}

    /**
     * This function will initialize the class.
     *
     * @return void
     */
    this.initialize = function() {
        this.container = target
        this.zoomable = this.container.find('.zoomable')
    
        this.zoomable.css({
           position: 'absolute',
            left: 0,
            top: 0
       })

        this.scrollEvent()
       this.zoomNow(1000)
      
        /**
         * Initialize event listeners
         */
        this.container[0]?.addEventListener('mousedown', this.handleDragStart)
        this.container[0]?.addEventListener('touchstart', this.handleDragStart)
        this.container[0]?.addEventListener('touchmove', this.handleDragMove)
        document?.addEventListener('mousemove', this.handleDragMove)
       document?.addEventListener('mouseup', this.handleDragEnd)
    }

    /**
     * Put to the center a certain node with selector string
     *
     * @param {string} node selector of the node
     * @param noTransition
     * @return {void}
     */
    this.toCenter = function(node, noTransition, top, marginLeft, dontZoom) {

        this.currentNode = this.container.find(node);
        if(this.currentNode.length != 0) {

            this.highlight()
    
            var coordinates =   this.getToCenterCoordinatesForReorder(this.currentNode, top)
            this.zoomable.css({
                position: 'absolute',
                // transition: noTransition ? 'none' : this.transition+'ms ease all',
                ...coordinates,
                left: marginLeft ? coordinates.left + marginLeft : coordinates.left
            })

            this.zoomNow(dontZoom ? this.zoom : 1000, !noTransition)
        }

    }

       /**
     * Put to the center a certain node with selector string during reorder
     *
     * @param {string} node selector of the node
     * @param noTransition
     * @return {void}
     */
       this.toCenterForReorder = function(node, noTransition, top, marginLeft, dontZoom) {

        this.currentNode = this.container.find(node);
        if(this.currentNode.length != 0) {

            this.highlight()
    
            var coordinates =  this.getToCenterCoordinatesForReorder(this.currentNode, top)
          
            this.zoomable.css({
                position: 'absolute',
                // transition: noTransition ? 'none' : this.transition+'ms ease all',
                ...coordinates,
                left: marginLeft ? coordinates.left + marginLeft : coordinates.left
            })

            this.zoomNow(dontZoom ? this.zoom : 1000, !noTransition)
        }

    }

    /**
     * 
     * @param {*} node 
     * @param {*} top 
     * @param {*} left 
     */
    this.positionNode = function(node, top, left, marginLeft, dontZoom, noTransition) {
        this.currentNode = this.container.find(node);

        if(this.currentNode.length != 0) {
            var coordinates = this.getToCenterCoordinates(this.currentNode, top, left);
            this.highlight()

            this.zoomable.css({
                position: 'absolute',
                // transition: noTransition ? 'none' : this.transition+'ms ease all',
                ...coordinates,
                left: marginLeft ? coordinates.left + marginLeft : coordinates.left
            })

            this.zoomNow(dontZoom ? this.zoom : 1000, !noTransition)
        }
    }

    /**
     * Return to center coordinates
     * 
     * @param {string} node
     * @return {object}
     */
    this.getToCenterCoordinates = function(node, top , left) {
        node = this.container.find(node);
        var node_position = node.position()
        var node_center = {}
        var zoom_scale = this.zoom * 0.001

        var origin_width = node.width() / 2
        var origin_height = node.height() / 2

        var wlr = ((node_position.left / zoom_scale) + origin_width) / this.zoomable.width()
        var htr = ((node_position.top / zoom_scale) + origin_height) / this.zoomable.height()

        node_center.x = (node_position.left / zoom_scale) + origin_width
        node_center.y = (node_position.top / zoom_scale) + origin_height

        var container_left_center = this.container.width() / 2
        var container_top_center = this.container.height() / 2

        return {
            'transform-origin': `${wlr * 100}% ${htr * 100}%`,
            left: ((left ? (left + origin_width) : null) || container_left_center) - node_center.x,
            top: ((top ? (top + origin_height) : null) || container_top_center) - node_center.y
        }
    }

      /**
     * Return to center coordinates for reorder
     * 
     * @param {string} node
     * @return {object}
     */
      this.getToCenterCoordinatesForReorder = function(node, top , left) {
        node = this.container.find(node);
        var node_position = node.offset()
        console.log(node_position)
        var node_center = {}
        var zoom_scale = this.zoom * 0.001

        var origin_width = node.width() / 2
        var origin_height = node.height() / 2

        var wlr = ((node_position.left / zoom_scale) + origin_width) / this.zoomable.width()
        var htr = ((node_position.top / zoom_scale) + origin_height) / this.zoomable.height()

        node_center.x = (node_position.left / zoom_scale) + origin_width
        node_center.y = (node_position.top / zoom_scale) + origin_height

        var container_left_center = this.container.width() / 2
        var container_top_center = this.container.height() / 2

        return {
            'transform-origin': `${wlr * 100}% ${htr * 100}%`,
            left: ((left ? (left + origin_width) : null) || container_left_center) - node_center.x,
            top: ((top ? (top + origin_height) : null) || container_top_center) - node_center.y
        }
    }


    /**
     * Highlight a node
     * 
     * @return {void}
     */
    this.highlight = function(node) {
       
        // remove highlight from other nodes
        this.container.find('.highlight-connection').removeClass(this.highlightClass)

        // add highlight class
        if(node) {
            this.container.find(node).addClass(this.highlightClass)
        } else {
            this.currentNode.addClass(this.highlightClass)
        }
    }

    /**
     * Initialize zoom event.
     * This will initialize mousewheel and DOMMouseScroll event listeners.
     * @return {void}
     */
    this.scrollEvent = function() {
        this.container.on('mousewheel DOMMouseScroll', (ev) => {
            this.currentNode = jQuery(ev.target).closest('.node')
            if(!this.currentNode.hasClass('dont-drag')) {
                ev.preventDefault()
                var container_position = this.container.offset()
                var zoomable_position = this.zoomable.position()
                var zoom = this.zoom

                var renew = false

                if(this.mouse_coordinates.x != ev.originalEvent.x || this.mouse_coordinates.y != ev.originalEvent.y) {
                    renew = true

                    this.mouse_coordinates = {
                        x: ev.originalEvent.x,
                        y: ev.originalEvent.y
                    }

                    var mouse_position = {
                        x: ev.originalEvent.x - container_position.left - zoomable_position.left,
                        y: ev.originalEvent.y - container_position.top - zoomable_position.top
                    }

                    this.zoom_coordinates = {
                        x: (mouse_position.x / (this.zoomable.width() * this.zoom * 0.001) * 100) +'%',
                        y: (mouse_position.y / (this.zoomable.height() * this.zoom * 0.001) * 100) + '%'
                    }

                }

                if(ev.type == "DOMMouseScroll") {
                    if(ev.originalEvent.detail > 0) {
                        zoom -=50
                    } else {
                        zoom +=50
                    }
                } else {
                    if(ev.originalEvent.deltaY > 1) {
                        zoom -=50
                    } else if(ev.originalEvent.deltaY < 0){
                        zoom +=50
                    }
                }

                if(zoom < 50) {
                    zoom = 50
                } else if(zoom > 2000) {
                    zoom = 2000;
                }

                if(zoom != this.zoom) {
                    this.zoomable.css({
                        'transform-origin': `${this.zoom_coordinates.x} ${this.zoom_coordinates.y}`,
                    })

                    if(renew) {

                        var left = zoomable_position.left - this.zoomable.position().left
                        var top = zoomable_position.top - this.zoomable.position().top

                        var new_position = {
                            left: (parseFloat(this.zoomable.css('left'))) + left,
                            top: (parseFloat(this.zoomable.css('top'))) + top
                        }

                        this.zoomable.css(new_position)
                    }
                    this.zoomNow(zoom, false)
                }
            }
        })
    }

    /**
     * This will apply zoom values
     * to zoomable element transform:scale and transition css properties.
     * @return {void}
     */
    this.zoomNow = function(zoom, transition) {
        this.zoom = zoom
        this.zoomable.css({
            transform: `scale(${this.zoom * 0.001})`,
            transition: transition ? this.transition+'ms ease all' : 'none',
        })

    }

    /**
     * The following code is for dragging feature
     */
    this.currentNode
    this.drag = false
    this.position = {x: 0, y: 0}
    this.mouse_initial_position = {x: 0, y: 0}
    this.boundary = {x: 0, y: 0}

    this.handleDragStart;
    this.handleDragMove;
    this.handleDragEnd;

    /**
     * This handles drag start on mousedown event.
     * 
     * @param {Object} e this is the event parameter
     * @return {void}
     */
    this.handleDragStart = (e) => {
        this.currentNode = jQuery(e.target).closest('.node')

        if(!this.currentNode.hasClass('dont-drag')) {

            /**
             * Deselect
             */
            if (window.getSelection) {window.getSelection().removeAllRanges()}
            else if (document.selection) {document.selection.empty()}

            
            e.stopPropagation();
            e.preventDefault();
            this.drag = true

            this.mouse_initial_position = { x: e.x, y: e.y }
            this.position = { x: parseInt(this.zoomable.css('left').replace('px', '')), y: parseInt(this.zoomable.css('top').replace('px', ''))}

            this.zoomable.css({
                position: 'absolute'
            })
        }
    }

    /**
     * This handles the drag move event.
     * 
     * @param {Object} e this is the event parameter
     */
    this.handleDragMove = (e) => {
        if(this.drag) {
            e.preventDefault();

            
            let x = e.x - this.mouse_initial_position.x
            let y = e.y - this.mouse_initial_position.y

            var x_difference = this.mouse_initial_position.x - e.x
            var y_difference = this.mouse_initial_position.y - e.y
            if(x_difference > 0 && x_difference > 20) {
                this.addDragOverlay()
            } else if(x_difference < 0 && x_difference < -20) {
                this.addDragOverlay()
            }

            if(y_difference < 0 && y_difference < -20) {
                this.addDragOverlay()
            } else if(y_difference > 0 && y_difference > 20) {
                this.addDragOverlay()
            }

            x = this.position.x + x
            y = this.position.y + y

            this.zoomable.css({
                position: 'absolute',
                transition: 'none',
                left: x,
                top: y,
            })
        }
    }

    /**
     * This handle the drag end even.
     * 
     * @param {Object} e this is the event parameter
     */
    this.handleDragEnd = (e) => {
        if(this.drag) {
            e.preventDefault();
            this.drag = false
            this.removeDragOverlay()
        }
    }

    /**
     * This function is for addressing 
     * click event inside the node element when it is dragged.
     * It adds a temporary overlay element
     * that will cancel out the click event inside the node element.
     * 
     * @return {void}
     */
    this.addDragOverlay = () => {
        if(!this.disableDragoverlay) {
            if(jQuery(this.currentNode).find('.drag-overlay').length == 0) {
                jQuery(this.currentNode).append('<div class="drag-overlay" style="position:absolute; top: 0px; left: 0px; width:100%; height: 100%; z-index: 1000"></div>')
            }
        }
    }

    /**
     * This will remove the Drag Overlay element.
     * 
     * @return {void}
     */
    this.removeDragOverlay = () => {
        jQuery(this.currentNode).find('.drag-overlay').remove()
    }

    this.unbind = () => {
        this.container[0]?.removeEventListener('mousedown', this.handleDragStart)
        this.container[0]?.removeEventListener('touchstart', this.handleDragStart)
        this.container[0]?.removeEventListener('touchmove', this.handleDragMove)
        document?.removeEventListener('mousemove', this.handleDragMove)
        document?.removeEventListener('mouseup', this.handleDragEnd)
    }

    // this.initialize();
}

export default UnickZoom
